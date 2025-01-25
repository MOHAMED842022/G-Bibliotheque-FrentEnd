import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NotificationService } from '../services/notification.service';
import { Notification } from '../models/notification';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.css',
})
export class NotificationComponent implements OnInit {
  notifications: Notification[] = [];
  unreadCount: number = 0;
  dropdownVisible: boolean = false;

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.getNotifications();
    // Mock notifications
    // this.notifications = [
    //   {
    //     id: 1,
    //     message: 'Vous avez réservé un livre avec succès',
    //     estLu: false,
    //   },
    //   {
    //     id: 2,
    //     message: 'Votre demande demprunt a été envoyée avec succès',
    //     estLu: false,
    //   },
    //   { id: 3, message: 'Bienvenue sur votre compte', estLu: true },
    // ];
    this.updateUnreadCount();
  }

  getNotifications() {
    this.notificationService.getAllNotifications().subscribe(
      (data) => {
        this.notifications = data;
        console.log(data);
      },
      (error) => {
        alert(error.message);
      }
    );
  }

  toggleDropdown(): void {
    this.dropdownVisible = !this.dropdownVisible;
  }

  markAsRead(notificationid: number) {
    console.log(notificationid);
    this.notificationService.markAsRead(notificationid).subscribe();
    this.updateUnreadCount();
  }

  updateUnreadCount(): void {
    this.unreadCount = this.notifications.filter((n) => !n.estLu).length;
  }
}
