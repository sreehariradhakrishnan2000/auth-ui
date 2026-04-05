import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { HttpClient } from '@angular/common/http';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '../../config/emailjs.config';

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

  constructor(private auth: AuthService, private router: Router, private http: HttpClient) {}

  login() {
    console.log('Login button clicked', { email: this.email });
    this.errorMessage = '';

    this.auth.login(this.email, this.password).subscribe({
      next: (res: any) => {
        console.log('Login successful', { role: res.role, token: res.token ? '[REDACTED]' : null });

        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);
        this.errorMessage = '';

        // Send login success email
        this.sendLoginSuccessEmail(this.email);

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

  private sendLoginSuccessEmail(email: string) {
    const templateParams = {
      to_email: email,
      to_name: 'User',
      subject: 'Login Successful - Account Access Notification',
      message: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Login Successful</h2>
          <p>Dear User,</p>
          <p>We are pleased to inform you that you have successfully logged into your account.</p>
          <p><strong>Login Details:</strong></p>
          <ul>
            <li>Email: ${email}</li>
            <li>Time: ${new Date().toLocaleString()}</li>
          </ul>
          <p>If this login was not initiated by you, please contact our support team immediately to secure your account.</p>
          <p>For your security, we recommend:</p>
          <ul>
            <li>Regularly updating your password</li>
            <li>Enabling two-factor authentication if available</li>
            <li>Monitoring your account activity</li>
          </ul>
          <p>If you have any questions or concerns, please don't hesitate to contact our support team.</p>
          <p>Best regards,<br>
          Auth UI Team</p>
        </div>
      `
    };

    // Initialize EmailJS with your public key
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);

    emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      templateParams
    ).then(
      (response) => {
        console.log('Login success email sent successfully', response);
      },
      (error) => {
        console.error('Failed to send login success email', error);
      }
    );
  }
}
