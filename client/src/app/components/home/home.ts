import { Component, OnInit } from '@angular/core';
import { GigService } from '../../services/gig';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  latestGigs: any[] = [];
  loading = true;
  constructor(private gigService: GigService, public authService: AuthService) {}
  ngOnInit(): void {
    this.gigService.getGigs().subscribe({
      next: (data: any[]) => {
        this.latestGigs = data.slice(0, 3);
        this.loading = false;
      },
      error: (err: any) => {
        console.log('error loading gigs:', err);
        this.loading = false;
      }
    });
  }
}