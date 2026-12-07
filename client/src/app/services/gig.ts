import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class GigService {
  // use local server during dev and Render backend when deployed
  private apiUrl = window.location.hostname === 'localhost'
    ? 'http://localhost:3000/api/gigs'
    : 'https://giglink-backend-tocg.onrender.com/api/gigs';

  constructor(private http: HttpClient, private authService: AuthService) {}

  // attach jwt token header for protected create, update, and delete calls
  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: token ? `Bearer ${token}` : ''
    });
  }
  getGigs(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
  getGig(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }
  createGig(gig: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, gig, { headers: this.getAuthHeaders() });
  }
  updateGig(id: string, gig: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, gig, { headers: this.getAuthHeaders() });
  }
  deleteGig(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() });
  }
}