import { Injectable } from '@angular/core';
import { Livre } from '../../../models/Mmed/livre';
import { catchError, Observable, throwError } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class GestionLivreService {
  private baseURL = 'http://localhost:8080/api/v1/admin/livres';
  private baseURLadd = 'http://localhost:8080/api/v1/admin/livres/add';
  private updatelivreURL = 'http://localhost:8080/api/v1/admin/uplivres';

  constructor(private http: HttpClient) {}

  getLivresList(): Observable<Livre[]> {
    const token = localStorage.getItem('token'); // Récupérer le token JWT depuis localStorage
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Ajouter le token dans les en-têtes
    });

    return this.http.get<Livre[]>(`${this.baseURL}`, { headers });
    console.log('toooken', token);
  }
  // Suppression d'un livre
  deleteBook(id: number): Observable<void> {
    const token = localStorage.getItem('token'); // Récupérer le token JWT depuis localStorage
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Ajouter le token dans les en-têtes
    });
    return this.http.delete<void>(`${this.baseURL}/${id}`, { headers });
  }
  // update livre

  // Méthode pour récupérer un livre par ID avec gestion des en-têtes et des erreurs
  getLivreById(id: number): Observable<Livre> {
    const token = localStorage.getItem('token'); // Récupérer le token JWT depuis localStorage
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Ajouter le token dans les en-têtes
    });

    return this.http.get<any>(`${this.baseURL}/${id}`, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la récupération du livre :', error);
        const message =
          error.status === 404
            ? 'Livre introuvable.'
            : 'Une erreur est survenue lors de la récupération du livre.';
        return throwError(() => new Error(message));
      })
    );
  }

  // Méthode pour mettre à jour un livre avec gestion des en-têtes et des erreurs
  updateLivre(livre: any): Observable<any> {
    const token = localStorage.getItem('token'); // Récupérer le token JWT depuis localStorage
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Ajouter le token dans les en-têtes
    });

    return this.http.put<any>(this.updatelivreURL, livre, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la mise à jour du livre :', error);
        const message =
          error.status === 400
            ? 'Données invalides. Veuillez vérifier les informations saisies.'
            : error.status === 401
            ? 'Non autorisé. Veuillez vous reconnecter.'
            : 'Une erreur est survenue lors de la mise à jour du livre.';
        return throwError(() => new Error(message));
      })
    );
  }

  // ajoter livre
  addLivre(livre: any): Observable<any> {
    const token = localStorage.getItem('token'); // Récupérer le token JWT depuis localStorage
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Ajouter le token dans les en-têtes
    });

    return this.http.post(`${this.baseURLadd}`, livre, { headers }).pipe(
      catchError((error) => {
        // Gestion des erreurs
        console.error('Erreur lors de l’ajout du livre:', error);
        return throwError(() => new Error(this.getErrorMessage(error)));
      })
    );
  }

  // Gestion des messages d'erreur
  private getErrorMessage(error: any): string {
    if (error.status === 0) {
      return 'Erreur réseau. Impossible de joindre le serveur.';
    } else if (error.status === 401) {
      return 'Non autorisé. Veuillez vérifier vos identifiants.';
    } else if (error.status === 403) {
      return 'Accès refusé. Vous n’avez pas les droits nécessaires.';
    } else if (error.status === 500) {
      return 'Erreur interne du serveur. Veuillez réessayer plus tard.';
    } else {
      return error.error?.message || 'Une erreur inconnue est survenue.';
    }
  }
}
