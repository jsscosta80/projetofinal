import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [FormsModule]
})
export class LoginComponent {
  email = '';
  senha = '';

  constructor(private auth: AuthService, private router: Router) {}

  entrar() {
    if (this.email === 'admin@ford.com' && this.senha === '123456') {
      this.auth.login();
      this.router.navigate(['/']);
    } else {
      alert('Usuário ou senha inválidos.');
    }
  }
}