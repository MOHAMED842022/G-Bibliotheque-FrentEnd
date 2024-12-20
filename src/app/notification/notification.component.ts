import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

interface Notification {
  id: number;
  message: string;
  estLu: boolean;
}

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

  constructor() {}

  ngOnInit(): void {
    // Mock notifications
    this.notifications = [
      {
        id: 1,
        message: 'Vous avez réservé un livre avec succès',
        estLu: false,
      },
      {
        id: 2,
        message: 'Votre demande demprunt a été envoyée avec succès',
        estLu: false,
      },
      { id: 3, message: 'Bienvenue sur votre compte', estLu: true },
    ];
    this.updateUnreadCount();
  }

  toggleDropdown(): void {
    this.dropdownVisible = !this.dropdownVisible;
  }

  markAsRead(notification: Notification): void {
    notification.estLu = true;
    this.updateUnreadCount();
  }

  updateUnreadCount(): void {
    this.unreadCount = this.notifications.filter((n) => !n.estLu).length;
  }
}
