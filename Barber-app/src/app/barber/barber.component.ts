import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-barber',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './barber.component.html',
  //styleUrl: './customer.component.css'
})
export class BarberComponent {
   userName: string = 'barber';
}
