import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private isRedirecting=false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    return next.handle(req).pipe(

      catchError((error: HttpErrorResponse) => {

        if (error.status === 401) {
            if(!this.isRedirecting){
              this.isRedirecting=true;
              if(this.authService.isLoggedIn()){
          
          alert('Session expired. Please login again.');
           
          this.authService.clearUser();
          }

          this.router.navigate(['/login']).then(()=>{
            this.isRedirecting=false;
          });
        }
      }
        
        return throwError(() => error);
      })
    );
    }
  }