import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthLocalService } from '../../auth/services/auth-local.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthLocalService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }

  return router.parseUrl('/auth/login');
};

export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthLocalService);
  const router = inject(Router);

  if (!authService.isLoggedIn()) {
    return true;
  }

  return router.parseUrl('/courses');
};
