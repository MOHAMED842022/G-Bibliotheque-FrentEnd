import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UtilisateurDTO } from '../../../models/Mmed/User/user.model';

export interface User {
  id: number;
  nom: string;
  email: string;
  userName: string;
  role: string;
  penalite: number;
}
@Injectable({
  providedIn: 'root',
})
export class UserService {
  private baseURL = 'http://localhost:8080/api/v1/auth/livres';

  constructor(private httpClient: HttpClient) {}

  getAllUsers(): Observable<User[]> {
    const token = localStorage.getItem('token'); // Récupère le token JWT
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      // 'Content-Type': 'application/json', // Ajoute le token dans l'en-tête Authorization
    });

    return this.httpClient.get<User[]>(this.baseURL, { headers });
  }
}
