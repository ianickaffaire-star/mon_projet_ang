import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const token = localStorage.getItem('token'); // ton token de session

  if (token) {
    return true; // autorise l’accès
  }

  router.navigate(['/login']); // sinon redirige
  return false;
};
