import { routes } from '../../../app.routes';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { ProfileDTO } from '../../../models/Mmed/profileDTO';

@Injectable({
  providedIn: 'root',
})
export class ProfileServiceService {
  private apiUrluserC = 'http://localhost:8080/api/v1/profile';
  constructor(private http: HttpClient) {}

  // ggggg
  getCurrentUser(): Observable<ProfileDTO> {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Aucun token trouvé dans localStorage');
      return throwError(() => new Error('Utilisateur non authentifié'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });

    return this.http.get<ProfileDTO>(this.apiUrluserC, { headers }).pipe(
      catchError((error) => {
        console.error(
          'Erreur lors de la récupération des informations utilisateur:',
          error
        );

        return throwError(
          () =>
            new Error(
              'Impossible de récupérer le profil utilisateur. Veuillez réessayer plus tard.'
            )
        );
      })
    );
  }

  // ggggggg
  // goVersProfile(): void {
  //   this.routes.navigate(['profile']); // Rediriger vers la page de connexion
  // }
}
