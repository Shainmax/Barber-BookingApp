import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  userName: string = 'Admin';

  cards = [
    { title: 'Total Barbers', value: 5 },
    { title: 'Today Appointments', value: 12 },
    { title: 'Total Customers', value: 30 },
    { title: 'Revenue', value: '₹5,000' }
  ];
}
