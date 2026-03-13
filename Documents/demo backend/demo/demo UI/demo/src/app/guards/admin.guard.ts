import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { of, catchError, map } from 'rxjs';

export const adminGuard = () => {

  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.loadUser().pipe(

    map(user => {

      if (user.role === 'ADMIN') {
        return true;
      }

      router.navigate(['/dashboard']);
      return false;
    }),

    catchError(() => {
      router.navigate(['/login']);
      return of(false);
    })

  );
};