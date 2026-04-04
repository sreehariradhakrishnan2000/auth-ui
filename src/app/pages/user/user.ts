import { Component } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { Router } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [TitleCasePipe, CardModule, ButtonModule],
  templateUrl: './user.html',
  styleUrls: ['./user.css'],
})
export class UserComponent {
  role = localStorage.getItem('role') || 'user';

  constructor(private router: Router) {}

  logout() {
    console.log('User logout button clicked');
    localStorage.clear();
    this.router.navigate(['/']);
  }
}
