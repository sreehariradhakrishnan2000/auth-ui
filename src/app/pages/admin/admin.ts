import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class AdminComponent {

  constructor(private router: Router) {}

  logout() {
    console.log('Admin logout button clicked');
    localStorage.clear();
    this.router.navigate(['/']);
  }
}
