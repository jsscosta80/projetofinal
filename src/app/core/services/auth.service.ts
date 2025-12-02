import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly KEY = 'logado';

  constructor(private router: Router) {}

  login() {
    localStorage.setItem(this.KEY, 'true');
  }

  logout() {
    localStorage.removeItem(this.KEY);
    this.router.navigate(['/login']);
  }

  isLogged(): boolean {
    return localStorage.getItem(this.KEY) === 'true';
  }
}