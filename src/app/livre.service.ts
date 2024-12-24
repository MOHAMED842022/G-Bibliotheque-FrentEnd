import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Livre } from './livre';

@Injectable({
  providedIn: 'root',
})
export class LivreService {
  private baseURL = 'http://localhost:8080/api';

  constructor(private httpClient: HttpClient) {}

  getLivresList(): Observable<Livre[]> {
    return this.httpClient.get<Livre[]>(`${this.baseURL}/livres`);
  }
  getLivreById(id: number): Observable<Livre> {
    return this.httpClient.get<Livre>(`${this.baseURL}/livres/${id}`);
  }

  // emprunterLivre(data: any): Observable<any> {
  //   return this.httpClient.post(`${this.baseURL}/empruntes/create`, data);
  // }
}
