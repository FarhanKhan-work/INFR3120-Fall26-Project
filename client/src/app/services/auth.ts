import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // use local server during dev and Render backend when deployed
  private apiUrl = window.location.hostname === 'localhost'
    ? 'http://localhost:3000/api/auth'
    : 'https://giglink-backend-tocg.onrender.com/api/auth';

  constructor(private http: HttpClient) {}
  
  // register new account and store jwt token
  register(name: string, email: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, { name, email, password }).pipe(
      tap((res: any) => {
        if (res.token) {
          localStorage.setItem('token', res.token);
          localStorage.setItem('user', JSON.stringify(res.user));
        }
      })
    );
  }
  // login existing account and store jwt token
  login(email: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap((res: any) => {
        if (res.token) {
          localStorage.setItem('token', res.token);
          localStorage.setItem('user', JSON.stringify(res.user));
        }
      })
    );
  }
  // clear saved token and user data
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
  getToken(): string | null {
    return localStorage.getItem('token');
  }
  getUser(): any {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  }
  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}