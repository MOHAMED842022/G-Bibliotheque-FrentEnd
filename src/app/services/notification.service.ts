import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Notification } from '../models/notification';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private baseUrl = 'http://localhost:8080/api/v1';

  constructor(private http: HttpClient) {}

  // Fetch all notifications for a user
  getAllNotifications(): Observable<Notification[]> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Include the JWT token in the Authorization header
    });
    return this.http.get<Notification[]>(`${this.baseUrl}/all/notifications`, {
      headers,
    });
  }

  // Fetch unread notifications for a user
  getUnreadNotifications(): Observable<Notification[]> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Include the JWT token in the Authorization header
    });
    return this.http.get<Notification[]>(
      `${this.baseUrl}/all/notifications/unread`,
      {
        headers,
      }
    );
  }

  // Mark a notification as read
  markAsRead(notificationId: number): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Include the JWT token in the Authorization header
    });
    console.log(headers);

    return this.http.put<any>(
      `${this.baseUrl}/all/notifications/read/${notificationId}`,
      {
        headers,
      }
    );
  }
}
