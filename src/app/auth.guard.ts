import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true; // Door is open!
  } else {
    // Door is locked! Redirect to login
    alert('Please Login first to access the Coffee Cafe! ☕');
    router.navigate(['/login']);
    return false;
  }
};