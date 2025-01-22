import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
<<<<<<<< HEAD:src/app/services/Smed/User/auth.service.ts
import { catchError, Observable, throwError } from 'rxjs';
========
import { Observable } from 'rxjs';
>>>>>>>> hes:src/app/services/auth.service.ts
import { Router } from '@angular/router';
export interface LoginResponse {
  token: string;
  role: string; // Add more fields if required
}
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = 'http://localhost:8080/api/v1/auth/signin';
  private apiSignUp = 'http://localhost:8080/api/v1/auth/signup';
<<<<<<<< HEAD:src/app/services/Smed/User/auth.service.ts
  
========
>>>>>>>> hes:src/app/services/auth.service.ts

  constructor(private http: HttpClient, private router: Router) {}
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

  // Méthode pour envoyer les données de l'utilisateur à l'API
  signup(user: any): Observable<any> {
    return this.http.post(this.apiSignUp, user);
  }
  // ***************************DECONECTER***********************
  // Méthode pour se déconnecter
  logout(): void {
    localStorage.removeItem('token'); // Supprimer le JWT
    this.router.navigate(['login']); // Rediriger vers la page de connexion
  }
  // Méthode pour récupérer le JWT depuis le stockage local
  getToken(): string | null {
    return localStorage.getItem('token');
  }
  // Vérifier si l'utilisateur est authentifié (c'est-à-dire si le JWT existe)
  isAuthenticated(): boolean {
    return this.getToken() !== null;
  }


<<<<<<<< HEAD:src/app/services/Smed/User/auth.service.ts
========
  isLoggedIn(): boolean {
    return localStorage.getItem('token') !== null;
  }

  canActivate(): boolean {
    if (this.isLoggedIn()) {
      return true;
    } else {
      this.router.navigate(['login']);
      return false;
    }
  }
>>>>>>>> hes:src/app/services/auth.service.ts
}
