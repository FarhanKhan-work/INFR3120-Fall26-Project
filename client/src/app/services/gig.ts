import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GigService {
  // backend api url (will update for cloud deploy later)
  private apiUrl = 'http://localhost:3000/api/gigs';

  constructor(private http: HttpClient) {}

  getGigs(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getGig(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }
}