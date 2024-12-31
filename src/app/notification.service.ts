import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private baseUrl = 'localhost:8080/api/notifications';

  constructor(private http: HttpClient) {}

  // Fetch all notifications for a user
  getAllNotifications(userId: number): Observable<Notification[]> {
    // return this.http.get<Notification[]>(`${this.baseUrl}?userId=${userId}`);
    return this.http.get<Notification[]>(`${this.baseUrl}/user/?userId=1`);
  }

  // Fetch unread notifications for a user
  getUnreadNotifications(userId: number): Observable<Notification[]> {
    return this.http.get<Notification[]>(
      `${this.baseUrl}/unread?userId=${userId}`
    );
  }

  // Mark a notification as read
  markAsRead(notificationId: number): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${notificationId}/read`, {});
  }
}
