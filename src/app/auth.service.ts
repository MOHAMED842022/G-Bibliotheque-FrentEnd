import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface LoginResponse {
  token: string;
  role: string; // Add more fields if required
}
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = 'http://localhost:8080/api/v1/auth/signin';

  constructor(private http: HttpClient) {}
  login(credentials: {
    username: string;
    password: string;
  }): Observable<LoginResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json', // Make sure the correct content type is set
    });

    return this.http.post<LoginResponse>(this.baseUrl, credentials, {
      headers,
    });
  }

  // Enregistrer le rôle dans le localStorage
  setUserRole(role: string) {
    localStorage.setItem('role', role);
  }

  getUserRole(): string | null {
    return localStorage.getItem('role');
  }

  private apiSignUp = 'http://localhost:8080/api/v1/auth/signup';

  // Méthode pour envoyer les données de l'utilisateur à l'API
  signup(user: any): Observable<any> {
    return this.http.post(this.apiSignUp, user);
  }

  // Method to call the signup API
  // signupa(user: {
  //   nom: string;
  //   email: string;
  //   username: string;
  //   password: string;
  // }): Observable<any> {
  //   return this.http.post(this.apiSignUp, user);
  // }
}
