import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginAppComponent } from './login-app/login-app.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Barber-app';
}
