import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostListener, Output } from '@angular/core';

@Component({
  selector: 'app-adherent-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './adherent-sidebar.component.html',
  styleUrl: './adherent-sidebar.component.css',
})
export class AdherentSidebarComponent {}
