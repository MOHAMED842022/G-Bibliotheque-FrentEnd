import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GestionEmpruntService {
  private apiUrl = 'http://localhost:8080/api/v1/admin/emprunt'; // L'URL de votre backend
  private apiUrlR =
    'http://localhost:8080/api/v1/admin/emprunt/validateEtCalculPenalite'; // L'URL de votre backend

  constructor(private http: HttpClient) {}

  //get List Empruts Demandé
  getEmpruntsDemande(): Observable<any[]> {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Aucun token trouvé dans localStorage');
      return throwError(() => new Error('Utilisateur non authentifié'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });

    return this.http.get<any[]>(`${this.apiUrl}/demande`, { headers }).pipe(
      catchError(this.handleError) // Gestion des erreurs
    );
  }

  //get List Empruts Validé
  getEmpruntsValide(): Observable<any[]> {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Aucun token trouvé dans localStorage');
      return throwError(() => new Error('Utilisateur non authentifié'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });

    return this.http.get<any[]>(`${this.apiUrl}/valide`, { headers }).pipe(
      catchError(this.handleError) // Gestion des erreurs
    );
  }
  // Méthode pour récupérer les emprunts actifs
  getActiveBorrows(): Observable<any[]> {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Aucun token trouvé dans localStorage');
      return throwError(() => new Error('Utilisateur non authentifié'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });

    return this.http.get<any[]>(`${this.apiUrl}/active`, { headers }).pipe(
      catchError(this.handleError) // Gestion des erreurs
    );
  }

  // Méthode pour récupérer les emprunts en retard
  getOverdueBorrows(): Observable<any[]> {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Aucun token trouvé dans localStorage');
      return throwError(() => new Error('Utilisateur non authentifié'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });
    return this.http.get<any[]>(`${this.apiUrl}/EnRetard`, { headers }).pipe(
      catchError(this.handleError) // Gestion des erreurs
    );
  }
  // VLAIDATION DENPRUNT
  validerEmprunt(empruntId: number): Observable<any> {
    const token = localStorage.getItem('token'); // Récupérer le token JWT depuis localStorage
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Ajouter le token dans les en-têtes
    });

    return this.http.put<any>(`${this.apiUrl}/valider/${empruntId}`, null, {
      headers,
    });
  }
  // ANULLATION DENPRUNT
  anullerEmprunt(empruntId: number): Observable<any> {
    const token = localStorage.getItem('token'); // Récupérer le token JWT depuis localStorage
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Ajouter le token dans les en-têtes
    });

    return this.http.put<any>(`${this.apiUrl}/anuller/${empruntId}`, null, {
      headers,
    });
  }
  // ACTIVATION DEMPRUNT
  activerEmprunt(empruntId: number): Observable<any> {
    const token = localStorage.getItem('token'); // Récupérer le token JWT depuis localStorage
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Ajouter le token dans les en-têtes
    });

    return this.http.put<any>(`${this.apiUrl}/activer/${empruntId}`, null, {
      headers,
    });
  }

  // Valider le retour d'un emprunt BY ADMIN
  validateReturnByAdmin(empruntId: number): Observable<any> {
    const token = localStorage.getItem('token'); // Récupérer le token JWT depuis localStorage
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Ajouter le token dans les en-têtes
    });

    return this.http
      .put(`${this.apiUrl}/validate-return/${empruntId}`, {}, { headers })
      .pipe(
        catchError((error) => {
          if (error.status === 403) {
            console.error(
              "Accès refusé : Vous n'avez pas les permissions nécessaires"
            );
          } else if (error.status === 401) {
            console.error('Non autorisé : Token expiré ou manquant');
          }
          return this.handleError(error);
        })
      );
  }

  returnBorrowWithPenalty(data: { borrowId: number }): Observable<any> {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Aucun token trouvé dans le stockage local.');
      return throwError(() => new Error('Utilisateur non authentifié.'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.http.post(`${this.apiUrlR}`, data, { headers }).pipe(
      catchError((error) => {
        if (error.status === 403) {
          console.error(
            "Accès refusé : Vous n'avez pas les permissions nécessaires"
          );
        } else if (error.status === 401) {
          console.error('Non autorisé : Token expiré ou manquant');
        }
        return this.handleError(error);
      })
    );
  }

  // Gestion des erreurs
  private handleError(error: any) {
    let errorMessage = 'Une erreur est survenue';
    let errorDetails = '';

    if (error.error instanceof ErrorEvent) {
      // Erreur côté client
      errorMessage = `Erreur: ${error.error.message}`;
      errorDetails = `Details: ${error.error.stack}`;
    } else {
      // Erreur côté serveur
      switch (error.status) {
        case 401:
          errorMessage = 'Non autorisé. Veuillez vérifier votre token.';
          break;
        case 403:
          errorMessage =
            "Accès refusé. Vous n'avez pas les permissions nécessaires.";
          break;
        case 404:
          errorMessage = 'Ressource non trouvée.';
          break;
        case 500:
          errorMessage = 'Erreur serveur interne.';
          break;
        default:
          errorMessage = `Erreur serveur: ${error.status}`;
          break;
      }

      // Si l'API renvoie un message d'erreur spécifique dans la réponse
      if (error.error && error.error.message) {
        errorDetails = `Détails: ${error.error.message}`;
      }
    }

    // Retourner un Observable avec un message d'erreur structuré
    return throwError(() => new Error(`${errorMessage} ${errorDetails}`));
  }
}
