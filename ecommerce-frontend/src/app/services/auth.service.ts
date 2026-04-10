import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

interface AuthRequest {
  username: string;
  password: string;
}

interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role?: string;
}

interface AuthResponse {
  token: string;
  tokenType: string;
  username: string;
  role: string;
  userId?: number;
  message: string;
}

interface UserInfo {
  username: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8086/api/auth';
  private readonly tokenKey = 'auth_token';
  private readonly userKey = 'user_info';
  private readonly userIdKey = 'user_id';
  
  private currentUserSubject = new BehaviorSubject<UserInfo | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      const userInfo = localStorage.getItem(this.userKey);
      if (userInfo) {
        try {
          this.currentUserSubject.next(JSON.parse(userInfo));
        } catch (e) {
          console.error('Error parsing user info from storage:', e);
        }
      }
    }
  }

  login(payload: AuthRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, payload).pipe(
      tap((res) => {
        if (res?.token) {
          localStorage.setItem(this.tokenKey, res.token);
          const userInfo: UserInfo = {
            username: res.username,
            role: res.role
          };
          localStorage.setItem(this.userKey, JSON.stringify(userInfo));
          if (res.userId) {
            localStorage.setItem(this.userIdKey, String(res.userId));
          }
          this.currentUserSubject.next(userInfo);
        }
      })
    );
  }

  register(payload: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, payload);
  }

  logout(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(this.tokenKey);
      localStorage.removeItem(this.userKey);
      localStorage.removeItem(this.userIdKey);
    }
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem(this.tokenKey);
    }
    return null;
  }

  isAuthenticated(): boolean {
    if (typeof window !== 'undefined' && window.localStorage) {
      return !!localStorage.getItem(this.tokenKey);
    }
    return false;
  }

  getCurrentUser(): UserInfo | null {
    return this.currentUserSubject.value;
  }

  getCurrentRole(): string | null {
    return this.currentUserSubject.value?.role || null;
  }

  isCustomer(): boolean {
    return this.getCurrentRole() === 'CUSTOMER';
  }

  isSeller(): boolean {
    return this.getCurrentRole() === 'SELLER';
  }

  isAdmin(): boolean {
    return this.getCurrentRole() === 'ADMIN';
  }
}


