import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { Livre } from '../../models/livre';

@Injectable({
  providedIn: 'root',
})
export class LivreService {
  private baseURL = 'http://localhost:8080/api/v1/user/livres';
  private baseURLdis = 'http://localhost:8080/api/v1/admin/all-booksDisponibles';

  constructor(private httpClient: HttpClient) {}

  getLivresList(): Observable<Livre[]> {
    const token = localStorage.getItem('token'); // Récupérer le token JWT depuis localStorage
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Ajouter le token dans les en-têtes
    });

    return this.httpClient.get<Livre[]>(`${this.baseURL}`, { headers });
    console.log('toooken', token);
  }
  getLivreById(id: number): Observable<Livre> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.httpClient.get<Livre>(`${this.baseURL}/${id}`, { headers });
  }
  getallBooksDisCount(): Observable<any> {
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('Aucun token trouvé dans localStorage');
        return throwError(() => new Error('Utilisateur non authentifié'));
      }

      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      });
      return this.httpClient.get<any>(this.baseURLdis, { headers });
    }
}
