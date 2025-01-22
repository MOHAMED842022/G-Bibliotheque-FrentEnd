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
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Include the JWT token in the Authorization header
    });
    return this.httpClient.get<Livre[]>(`${this.baseURL}/all`, {
      headers,
    });
  }
  getLivreById(id: number): Observable<Livre> {
    return this.httpClient.get<Livre>(`${this.baseURL}/livres/${id}`);
  }

  // emprunterLivre(data: any): Observable<any> {
  //   return this.httpClient.post(`${this.baseURL}/empruntes/create`, data);
  // }
}
