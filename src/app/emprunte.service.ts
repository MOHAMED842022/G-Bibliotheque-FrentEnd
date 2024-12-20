import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmprunteService {
  private baseUrl = 'localhost:8080/api/emp';

  constructor(private http: HttpClient) {}
}
