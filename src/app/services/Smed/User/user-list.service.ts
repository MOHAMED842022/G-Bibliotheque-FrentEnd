import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { catchError, Observable, tap, throwError } from 'rxjs';
import {
  PageUtilisateurDTO,
  UtilisateurDTO,
} from '../../../models/Mmed/User/user.model';
import { User } from './user.service';
import { UserDTO } from '../../../models/Mmed/User/UserDTO';

@Injectable({
  providedIn: 'root',
})
export class UserListService {
  private apiUrl = 'http://localhost:8080/api/v1/admin/users';
  private apiUrlcount = 'http://localhost:8080/api/v1/admin/all';
  private apiUrlup = 'http://localhost:8080/api/v1/admin/update';
  constructor(private http: HttpClient) {}
  getUsers(
    page: number,
    size: number,
    search?: string
  ): Observable<PageUtilisateurDTO> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('token')}`,
      'Content-Type': 'application/json',
    });

    let params = new HttpParams().set('page', page).set('size', size);
    if (search) {
      params = params.set('search', search);
    }

    return this.http.get<PageUtilisateurDTO>(this.apiUrl, { headers, params });
  }

  // Supprimer un utilisateur
  deleteUser(userId: number): Observable<void> {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token non disponible. Veuillez vous connecter.');
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });

    return this.http.delete<void>(`${this.apiUrl}/${userId}`, { headers });
  }
  // Récupérer les détails d'un utilisateur
  getUserDetails(userId: number) {
    return this.http.get(`${this.apiUrl}/${userId}`);
  }

  getUserById(id: number): Observable<UserDTO> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('token')}`, // Token JWT
      'Content-Type': 'application/json', // Type de contenu
    });

    return this.http.get<UserDTO>(`${this.apiUrl}/${id}`, { headers }).pipe(
      tap((data) => console.log('API Response:', data)), // Inspecter la réponse
      catchError((err) => {
        console.error('API Error:', err); // Log des erreurs
        return throwError(() => err); // Propager l'erreur
      })
    );
  }
  //modifier user
  updateUser(id: number, user: UserDTO): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('token')}`, // Token JWT
      'Content-Type': 'application/json', // Type de contenu
    });
    return this.http.put(`${this.apiUrlup}/${id}`, user, { headers });
  }
  getallUsersCount(): Observable<any> {
    const token = localStorage.getItem('token');
    if (!token) {
      console.error('Aucun token trouvé dans localStorage');
      return throwError(() => new Error('Utilisateur non authentifié'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });
    return this.http.get<any>(this.apiUrlcount, { headers });
  }

  // getEmpruntByIdUser(id:number):Observable<EmpruntDTO>{
  //   const headers = new HttpHeaders({
  //     Authorization: `Bearer ${localStorage.getItem('token')}`,
  //     'Content-Type': 'application/json',
  //   });

  // }
}
