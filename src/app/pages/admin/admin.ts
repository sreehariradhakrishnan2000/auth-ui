import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CardModule, ButtonModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css'],
})
export class AdminComponent {

  constructor(private router: Router) {}

  logout() {
    console.log('Admin logout button clicked');
    localStorage.clear();
    this.router.navigate(['/']);
  }
}
