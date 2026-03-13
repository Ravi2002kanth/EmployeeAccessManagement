import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { of, catchError, map } from 'rxjs';

export const authGuard = () => {

  const authService = inject(AuthService);
  const router = inject(Router);

  if(authService.getCurrentUser()){
    return true;
  }
  return authService.loadUser().pipe(

    map(user => {authService.getCurrentUser()
    return true;
}),

    catchError(() => {
      router.navigate(['/login']);
      return of(false);
    })

  );
};