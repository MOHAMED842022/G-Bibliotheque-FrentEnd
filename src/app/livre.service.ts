import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Livre } from './livre';

@Injectable({
  providedIn: 'root',
})
export class LivreService {
  private baseURL = 'http://localhost:8080/api/livres';

  constructor(private httpClient: HttpClient) {}

  getLivresList(): Observable<Livre[]> {
    return this.httpClient.get<Livre[]>(`${this.baseURL}`);
  }
  getLivreById(id: number): Observable<Livre> {
    return this.httpClient.get<Livre>(`${this.baseURL}/${id}`);
  }
}
