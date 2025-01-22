import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

export interface Utilisateur {
  id: number;
  nom: string;
  email: string;
  username: string;
  penalite: number;
  // accountNonLocked: boolean;
}
@Injectable({
  providedIn: 'root',
})
export class penalityService {
  private apiUrl = 'http://localhost:8080/api/v1/admin/with-penalty'; // Modifier l'URL si nécessaire
  private apiUrlR = 'http://localhost:8080/api/v1/admin';
  // Modifier l'URL si nécessaire

  constructor(private http: HttpClient) {}

  getUtilisateurswithPnltyunblockAccount(): Observable<Utilisateur[]> {
    const token = localStorage.getItem('token'); // Récupérer le token JWT depuis localStorage
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Ajouter le token dans les en-têtes
    });

    return this.http
      .get<Utilisateur[]>(this.apiUrl, { headers }) // Passer les en-têtes à la requête GET
      .pipe(
        catchError((error: HttpErrorResponse) => {
          // Gérer les erreurs HTTP ici
          if (error.status === 400) {
            console.error('Erreur : Données invalides.', error.message);
          } else if (error.status === 401) {
            console.error(
              'Erreur : Non autorisé. Vérifiez le token.',
              error.message
            );
          } else if (error.status === 404) {
            console.error('Erreur : Ressource non trouvée.', error.message);
          } else if (error.status === 500) {
            console.error('Erreur : Problème côté serveur.', error.message);
          } else {
            console.error('Erreur inconnue :', error.message);
          }

          // Renvoyer une erreur observable lisible pour l'utilisateur
          return throwError(
            () =>
              new Error(
                'Une erreur est survenue. Veuillez réessayer plus tard.'
              )
          );
        })
      );
  }

  getBlockedUsers(): Observable<any> {
    const token = localStorage.getItem('token'); // Récupérer le token JWT depuis localStorage
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Ajouter le token dans les en-têtes
      'Content-Type': 'application/json',
    });

    return this.http
      .get<any>(`${this.apiUrlR}/blocked`, {
        headers,
      }) // Passer les en-têtes à la requête GET
      .pipe(
        catchError((error: HttpErrorResponse) => {
          // Gérer les erreurs HTTP ici
          if (error.status === 400) {
            console.error('Erreur : Données invalides.', error.message);
          } else if (error.status === 401) {
            console.error(
              'Erreur : Non autorisé. Vérifiez le token.',
              error.message
            );
          } else if (error.status === 404) {
            console.error('Erreur : Ressource non trouvée.', error.message);
          } else if (error.status === 500) {
            console.error('Erreur : Problème côté serveur.', error.message);
          } else {
            console.error('Erreur inconnue :', error.message);
          }

          // Renvoyer une erreur observable lisible pour l'utilisateur
          return throwError(
            () =>
              new Error(
                'Une erreur est survenue. Veuillez réessayer plus tard.'
              )
          );
        })
      );
  }

  resetPenalite(utilisateurId: number): Observable<void> {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Aucun token trouvé dans le stockage local.');
      return throwError(() => new Error('Utilisateur non authentifié.'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });

    return this.http
      .put<void>(`${this.apiUrlR}/${utilisateurId}/reset-penalty`, null, {
        headers,
      })
      .pipe(
        catchError((error) => {
          if (error.status === 403) {
            alert(
              'Accès refusé : Vous n’avez pas les permissions nécessaires.'
            );
          } else if (error.status === 401) {
            alert(
              'Non autorisé : Votre session a expiré, veuillez vous reconnecter.'
            );
          }
          return throwError(
            () => new Error(error.message || 'Erreur inconnue.')
          );
        })
      );
  }

  lockAccount(utilisateurId: number): Observable<void> {
    return this.http.put<void>(
      `${this.apiUrl}/${utilisateurId}/lock-account`,
      {}
    );
  }
  // Bloquer un utilisateur
  blockUser(userId: number): Observable<string> {
    // Vérification de l'ID utilisateur
    if (!userId || userId <= 0) {
      console.error('ID utilisateur invalide');
      return throwError(() => new Error('ID utilisateur invalide'));
    }

    // Récupération du token dans localStorage
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Aucun token trouvé dans localStorage');
      return throwError(() => new Error('Utilisateur non authentifié'));
    }

    // Configuration des en-têtes de la requête
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });

    // Requête PUT pour bloquer l'utilisateur
    return this.http.put<string>(`${this.apiUrlR}/block/${userId}`, null, {
      headers,
    });
  }

  // Débloquer un utilisateur
  unblockUser(userId: number): Observable<string> {
    // Vérification de l'ID utilisateur
    if (!userId || userId <= 0) {
      console.error('ID utilisateur invalide');
      return throwError(() => new Error('ID utilisateur invalide'));
    }

    // Récupération du token dans localStorage
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Aucun token trouvé dans localStorage');
      return throwError(() => new Error('Utilisateur non authentifié'));
    }

    // Configuration des en-têtes de la requête
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });

    // Requête PUT pour débloquer l'utilisateur
    return this.http.put<string>(`${this.apiUrlR}/unblock/${userId}`, null, {
      headers,
    });
  }
}
