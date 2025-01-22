import { Component } from '@angular/core';
import { AdminSideBareComponent } from '../admin-side-bare/admin-side-bare.component';

@Component({
  selector: 'app-dashboard-admin',
  standalone: true,
  imports: [AdminSideBareComponent],
  templateUrl: './dashboard-admin.component.html',
  styleUrl: './dashboard-admin.component.css',
})
export class DashboardAdminComponent {}
