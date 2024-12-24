import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmprunteService {
  private baseURL = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  emprunterLivre(data: any): Observable<any> {
    return this.http.post(`${this.baseURL}/empruntes/create`, data);
  }
}
