import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ContatoComponent } from './pages/contato/contato.component';
import { LancamentoComponent } from './pages/lancamento/lancamento.component';
import { LoginComponent } from './pages/login/login.component';
import { AuthGuard } from './core/services/auth.guard.service';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'contato', component: ContatoComponent, canActivate: [AuthGuard] },
  { path: 'lancamento', component: LancamentoComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];