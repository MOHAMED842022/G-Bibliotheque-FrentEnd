import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private baseURL = 'http://localhost:8080/api/v1/user';

  constructor(private http: HttpClient) {}
  getTotalLivresEmpruntes(): Observable<number> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Include the JWT token in the Authorization header
    });
    return this.http.get<number>(`${this.baseURL}/emprunts/count`, {
      headers,
    });
  }

  getTotalEmpruntesValide(): Observable<number> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Include the JWT token in the Authorization header
    });
    return this.http.get<number>(`${this.baseURL}/emprunts/count/valide`, {
      headers,
    });
  }

  getTotalLivresReserve(): Observable<number> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Include the JWT token in the Authorization header
    });
    return this.http.get<number>(`${this.baseURL}/reservations/count`, {
      headers,
    });
  }
}
