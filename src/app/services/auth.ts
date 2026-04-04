import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private API = 'http://localhost:3000/api/auth';

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    console.log('AuthService.login called', { email, password: password ? '***' : '' });
    return this.http.post(`${this.API}/login`, { email, password });
  }
}
