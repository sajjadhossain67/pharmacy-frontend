import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LoginDto { username: string; password: string; }
export interface AuthResponse {
  access_token: string;
  user: { id: string; username: string; role: string };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly TOKEN_KEY = 'pharmacy_token';
  private readonly USER_KEY  = 'pharmacy_user';
  private http   = inject(HttpClient);
  private router = inject(Router);
  private auth$  = new BehaviorSubject<boolean>(this.hasToken());

  get isLoggedIn$(): Observable<boolean> { return this.auth$.asObservable(); }
  get isLoggedIn(): boolean { return this.hasToken(); }

  login(dto: LoginDto): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, dto).pipe(
      tap(res => {
        localStorage.setItem(this.TOKEN_KEY, res.access_token);
        localStorage.setItem(this.USER_KEY, JSON.stringify(res.user));
        this.auth$.next(true);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.auth$.next(false);
    this.router.navigate(['/login']);
  }

  getToken(): string | null { return localStorage.getItem(this.TOKEN_KEY); }

  getCurrentUser(): { id: string; username: string; role: string } | null {
    const raw = localStorage.getItem(this.USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  private hasToken(): boolean { return !!localStorage.getItem(this.TOKEN_KEY); }
}
