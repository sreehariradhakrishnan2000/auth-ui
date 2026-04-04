import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [NgIf, FormsModule, CardModule, InputTextModule, ButtonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    console.log('Login button clicked', { email: this.email });
    this.errorMessage = '';

    this.auth.login(this.email, this.password).subscribe({
      next: (res: any) => {
        console.log('Login successful', { role: res.role, token: res.token ? '[REDACTED]' : null });

        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);
        this.errorMessage = '';

        if (res.role === 'admin') {
          console.log('Navigating to admin dashboard');
          this.router.navigate(['/admin']);
        } else {
          console.log('Navigating to user dashboard');
          this.router.navigate(['/user']);
        }
      },
      error: (err) => {
        console.error('Login failed', err);
        this.errorMessage = err?.error?.message || 'Invalid login credentials. Please check your email and password.';
      }
    });
  }
}
