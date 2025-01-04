import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Livre } from '../models/livre';

@Injectable({
  providedIn: 'root',
})
export class LivreService {
  private baseURL = 'http://localhost:8080/api/v1/user/livres';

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
}
