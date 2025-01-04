import { Component, OnInit } from '@angular/core';
import { AdminSideBareComponent } from "../admin-side-bare/admin-side-bare.component";
// import { Chart, registerables } from 'chart.js';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [AdminSideBareComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css',
})
export class AdminDashboardComponent implements OnInit {
  constructor() {
    // Chart.register(...registerables);
  }

  ngOnInit(): void {
    this.renderCharts();
  }

  renderCharts(): void {
    // new Chart('areaChart', {
    //   type: 'line',
    //   data: {
    //     labels: ['January', 'February', 'March', 'April', 'May', 'June'],
    //     datasets: [
    //       {
    //         label: 'Example Data',
    //         data: [100, 200, 150, 300, 250, 400],
    //         borderColor: 'blue',
    //         fill: true,
    //         backgroundColor: 'rgba(0, 123, 255, 0.2)',
    //       },
    //     ],
    //   },
    // });
    // new Chart('barChart', {
    //   type: 'bar',
    //   data: {
    //     labels: ['January', 'February', 'March', 'April', 'May', 'June'],
    //     datasets: [
    //       {
    //         label: 'Example Data',
    //         data: [500, 400, 300, 700, 600, 800],
    //         backgroundColor: 'rgba(255, 99, 132, 0.5)',
    //       },
    //     ],
    //   },
    // });
  }
}
