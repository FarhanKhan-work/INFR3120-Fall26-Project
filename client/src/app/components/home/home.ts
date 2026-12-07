import { Component, OnInit } from '@angular/core';
import { GigService } from '../../services/gig';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  latestGigs: any[] = [];
  loading = true;

  constructor(private gigService: GigService) {}

  ngOnInit(): void {
    // get the 3 most recent gigs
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