import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { catchError, Observable, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmpruntServiceService {
  private apiUrl = 'http://localhost:8080/api/v1/admin/emprunt';
  constructor(private http: HttpClient) {}

  getActiveEmpruntsByUtilisateur(id: number): Observable<any[]> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('token')}`, // Token JWT
      'Content-Type': 'application/json', // Type de contenu
    });
    return this.http
      .get<any[]>(`${this.apiUrl}/${id}/actifs`, { headers })
      .pipe(
        tap((data) => console.log('API Response1:', data)),
        catchError((err) => {
          console.error('API Error:', err);
          return throwError(() => err);
        })
      );
  }
}
