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
// import { Router } from '@angular/router';
@Injectable()
export class ErrorInterceptor implements HttpInterceptor{
    intercept(
        req:HttpRequest<any>,next:HttpHandler):Observable<HttpEvent<any>>{
            return next.handle(req).pipe(
                catchError((error:HttpErrorResponse)=>{
                    let message="Something went wrong";
                    if(error.error?.error){
                        message=error.error.error;
                    }else if(typeof error.error==="string"){
                        message=error.error;
                    }
                    alert(message);
                    return throwError(()=>new Error(message));
                })
            )
        }
}