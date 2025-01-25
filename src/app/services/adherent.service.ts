import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Livre } from '../models/livre';

@Injectable({
  providedIn: 'root',
})
export class AdherentService {
  private baseURL = 'http://localhost:8080/api/v1/user';

  constructor(private http: HttpClient) {}

  getLivresList(): Observable<Livre[]> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Include the JWT token in the Authorization header
    });
    return this.http.get<Livre[]>(`${this.baseURL}/livres/all`, {
      headers,
    });
  }

  emprunterLivre(livreId: number): Observable<any> {
    const params = new HttpParams().set('livreId', livreId.toString());
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.post(`${this.baseURL}/emprunts/create`, null, {
      headers,
      params,
    });
  }
  reserverLivre(livreId: number): Observable<any> {
    const params = new HttpParams().set('livreId', livreId.toString());
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.post(`${this.baseURL}/reservations/create`, null, {
      headers,
      params,
    });
  }

  confirmerReservation(reservationId: number): Observable<any> {
    const params = new HttpParams().set(
      'reservationId',
      reservationId.toString()
    );
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.put<any>(
      `${this.baseURL}/reservations/confirmer/${reservationId}`,
      null,
      { headers, params }
    );
  }

  anullerReservation(reservationId: number): Observable<any> {
    const params = new HttpParams().set(
      'reservationId',
      reservationId.toString()
    );
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.put<any>(
      `${this.baseURL}/reservations/anuller/${reservationId}`,
      null,
      { headers, params }
    );
  }

  getUtlisateurEmpruntsDemande(): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get<number>(
      `${this.baseURL}/emprunts/demande/authetificated`,
      {
        headers,
      }
    );
  }

  getUtlisateurEmpruntsValide(): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get<number>(
      `${this.baseURL}/emprunts/valide/authetificated`,
      {
        headers,
      }
    );
  }

  getUtlisateurEmpruntsActive(): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get<number>(
      `${this.baseURL}/emprunts/active/authetificated`,
      {
        headers,
      }
    );
  }

  getUtlisateurReservations(): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get<number>(
      `${this.baseURL}/reservations/authetificated`,
      {
        headers,
      }
    );
  }

  getUtlisateurEmpruntsHistory(): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get<number>(
      `${this.baseURL}/emprunts/returned/authetificated`,
      {
        headers,
      }
    );
  }
}
