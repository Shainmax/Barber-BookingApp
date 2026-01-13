import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login-app',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, HttpClientModule],
  templateUrl: './login-app.component.html',
  styleUrls: ['./login-app.component.css']
})
export class LoginAppComponent {

  loginform: FormGroup;
  errorMessage: string = '';
  isLoading = false;

  private apiUrl = 'https://localhost:7126/api/auth/login';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient
  ) {
    this.loginform = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  // Getter for easy access to form controls
  get c() {
    return this.loginform.controls;
  }

  onLogin() {
    this.errorMessage = '';

    // If form invalid, show error
    if (this.loginform.invalid) {
      this.errorMessage = 'Please enter username and password';
      return;
    }

    this.isLoading = true;

    // Prepare login data with correct property names (match backend DTO)
    const loginData = {
      Username: this.loginform.value.username,
      Password: this.loginform.value.password
    };

    console.log('Sending login request:', loginData);

    this.http.post<any>(this.apiUrl, loginData).subscribe({
      next: (res) => {
        console.log('Login response:', res);
        this.isLoading = false;

        // Save session info
        sessionStorage.setItem('userId', res.userId);
        sessionStorage.setItem('username', res.username);
        sessionStorage.setItem('role', res.role);

        // Navigate based on role
        switch (res.role) {
          case 'Admin':
            this.router.navigate(['/dashboard']);
            break;
          case 'Barber':
            this.router.navigate(['/barber']);
            break;
          case 'Customer':
            this.router.navigate(['/customer']);
            break;
          default:
            this.router.navigate(['/']); // fallback
        }
      },
      error: (err) => {
        console.error('Login error:', err);
        this.isLoading = false;

        if (err.status === 401) {
          this.errorMessage = 'Invalid username or password';
        } else if (err.status === 0) {
          this.errorMessage = 'Cannot connect to server';
        } else {
          this.errorMessage = 'Server error. Please try again later';
        }
      }
    });
  }
}
