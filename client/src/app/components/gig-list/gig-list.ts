import { Component, OnInit } from '@angular/core';
import { GigService } from '../../services/gig';

@Component({
  selector: 'app-gig-list',
  standalone: false,
  templateUrl: './gig-list.html',
  styleUrl: './gig-list.css'
})
export class GigList implements OnInit {
  gigs: any[] = [];
  loading = true;
  error = '';

  constructor(private gigService: GigService) {}

  ngOnInit(): void {
    this.gigService.getGigs().subscribe({
      next: (data: any[]) => {
        this.gigs = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.log('error:', err);
        this.error = 'Could not load gigs from server.';
        this.loading = false;
      }
    });
  }
}