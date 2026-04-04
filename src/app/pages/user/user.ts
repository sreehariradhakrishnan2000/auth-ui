import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class UserComponent {

  constructor(private router: Router) {}

  logout() {
    console.log('User logout button clicked');
    localStorage.clear();
    this.router.navigate(['/']);
  }
}
