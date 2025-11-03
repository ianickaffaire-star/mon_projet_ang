import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { ForgotPassword } from './auth/forgot-password/forgot-password';
import { List } from './articles/list/list';
import { Detail } from './articles/detail/detail';
import { Form } from './articles/form/form';
import { authGuard } from './auth/auth.guard'; // ✅ on va le créer juste après

export const routes: Routes = [
  // 🟦 Redirection par défaut : vers login si pas encore connecté
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // 🔐 Auth
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'forgot-password', component: ForgotPassword },

  // 📰 Articles (protégés par le guard)
  { path: 'articles', component: List, canActivate: [authGuard] },
  { path: 'articles/new', component: Form, canActivate: [authGuard] },
  { path: 'articles/:id', component: Detail, canActivate: [authGuard] },
  { path: 'articles/:id/edit', component: Form, canActivate: [authGuard] },

  // 🔁 Si aucune route ne correspond → retour login
  { path: '**', redirectTo: 'login' },
];

