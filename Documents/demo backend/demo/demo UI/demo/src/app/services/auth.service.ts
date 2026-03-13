import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export interface UserResponse {
  id: number;
  username: string;
  role: 'ADMIN' | 'USER';
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  private apiUrl = `${environment.apiUrl}/auth`;

  // 🔥 Reactive user state
  private userSubject = new BehaviorSubject<UserResponse | null>(null);
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(data: { username: string; password: string }) {
    return this.http.post(
      `${this.apiUrl}/login`,
      data,
      { withCredentials: true }
    );
  }

  register(data: { username: string; password: string }) {
    return this.http.post(
      `${this.apiUrl}/register`,
      data,
      { withCredentials: true }
    );
  }

  loadUser(): Observable<UserResponse> {
    return this.http.get<UserResponse>(
      `${this.apiUrl}/me`,
      { withCredentials: true }
    ).pipe(
      tap(user => this.userSubject.next(user))
    );
  }

  logout() {
    return this.http.post(
      `${this.apiUrl}/logout`,
      {},
      { withCredentials: true }
    ).pipe(
      tap(() => this.userSubject.next(null))
    );
  }

  
  getCurrentUser(): UserResponse | null {
    return this.userSubject.value;
  }

  
  isAdmin(): boolean {
    return this.userSubject.value?.role === 'ADMIN';
  }

  isLoggedIn(): boolean {
    return this.userSubject.value !== null;
  }
  clearUser() {
  this.userSubject.next(null);
}
}