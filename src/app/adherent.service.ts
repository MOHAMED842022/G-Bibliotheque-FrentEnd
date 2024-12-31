import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AdherentService {
  private baseURL = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  emprunterLivre(data: any): Observable<any> {
    return this.http.post(`${this.baseURL}/empruntes/create`, data);
  }
  reserverLivre(utilisateurId: number, livreId: number): Observable<any> {
    const params = new HttpParams()
      .set('utilisateurId', utilisateurId.toString())
      .set('livreId', livreId.toString());
    return this.http.post(`${this.baseURL}/reservations/create`, null, {
      params,
    });
  }
}
