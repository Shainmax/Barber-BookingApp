import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

 
isOpen = true; // OPEN by default

  constructor(public router: Router) {}

  toggle() {
    this.isOpen = !this.isOpen;
  }

  isAdmin() {
    return this.router.url.startsWith('/dashboard');
  }
}
